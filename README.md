# MDR Infection Control System

A futuristic, role-based hospital infection control system with glass-morphic UI, neon aesthetics, and strict RBAC workflows.

## 🚀 Features

### Role-First Authentication Flow
- **Role Selection Screen**: Choose from Admin, Nursing/Reception, Lab, or Response Team
- **Dual Auth**: Login and Sign-up flows with role-specific permissions
- **Protected Routes**: Role-based access control throughout the application

### 4 Role-Specific Dashboards

#### 👨‍💼 Admin Dashboard
- Full system oversight with comprehensive metrics
- User management (create/edit/delete users)
- Device inventory management (assign/unassign wearables)
- System settings and configuration
- Audit logs and activity tracking

#### 👩‍⚕️ Nursing/Reception Dashboard
- Patient registration and management
- Ward-specific patient lists
- Check-in/Check-out workflows
- Wearable band assignment
- Quick isolation marking

#### 🧪 Lab Dashboard
- Lab result upload (manual entry & CSV import)
- Link results to patients by MRN
- MDR detection and alerting
- Result history and reporting

#### 🚨 Response Team Dashboard
- Priority alert queue
- Contact tracing visualization
- Task management and assignment
- Ward mapping with affected zones

## 🎨 Design System

### Color Palette
- **Neon Cyan** (`#00F0FF`): Primary actions and admin theme
- **Neon Magenta** (`#FF33CC`): Secondary actions and nursing theme
- **Electric Blue** (`#3399FF`): Lab theme
- **Neon Lime** (`#CCFF00`): Response team theme

### UI Features
- **Glass-morphism**: Blurred translucent panels with neon borders
- **Framer Motion animations**: Floating cards, page transitions, modal pop-ins
- **Glow effects**: Neon shadows on interactive elements
- **Responsive design**: Mobile, tablet, and desktop optimized
- **Accessibility**: Keyboard navigation, ARIA labels

## 📦 Tech Stack

- **React** 18 + **TypeScript**
- **Vite** for blazing-fast builds
- **Tailwind CSS** with custom design tokens
- **shadcn/ui** components (Radix primitives)
- **Framer Motion** for animations
- **React Query** for data fetching/state
- **React Router** v6 for routing
- **Recharts** for data visualization
- **Lucide React** for icons

## 🏃 Quick Start

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd mdr-infection-control

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will run on `http://localhost:8080`

### Mock Credentials

Use these credentials to test different roles:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hospital.local | admin |
| Nursing | nurse@hospital.local | nurse |
| Lab | lab@hospital.local | lab |
| Response Team | respond@hospital.local | respond |

## 📂 Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn components (Button, Badge, etc.)
│   ├── GlassCard.tsx    # Reusable glass-morphic card
│   ├── StatCard.tsx     # Dashboard metric cards
│   ├── PageTransition.tsx  # Page animation wrapper
│   ├── Layout.tsx       # Main layout with sidebar
│   └── ProtectedRoute.tsx  # Route guard wrapper
├── contexts/
│   └── AuthContext.tsx  # Authentication state management
├── data/
│   └── mockData.ts      # Mock JSON data
├── hooks/
│   └── useData.ts       # React Query hooks
├── pages/
│   ├── RoleSelection.tsx   # Landing page
│   ├── Auth.tsx            # Login/Signup
│   ├── AdminDashboard.tsx
│   ├── NursingDashboard.tsx
│   ├── LabDashboard.tsx
│   └── ResponseDashboard.tsx
├── types/
│   └── index.ts         # TypeScript interfaces
├── index.css            # Design system tokens
└── App.tsx              # Root component with routing
```

## 🔐 RBAC Implementation

### Permission Matrix

| Feature | Admin | Nursing | Lab | Response |
|---------|-------|---------|-----|----------|
| View all patients | ✅ | Ward only | View only | View only |
| Add/Edit patients | ✅ | Ward only | ❌ | ❌ |
| Upload lab results | ✅ | ❌ | ✅ | ❌ |
| Manage devices | ✅ | Assign only | ❌ | ❌ |
| View alerts | ✅ | ✅ | ✅ | ✅ |
| Acknowledge alerts | ✅ | ✅ | ❌ | ✅ |
| User management | ✅ | ❌ | ❌ | ❌ |
| System settings | ✅ | ❌ | ❌ | ❌ |

### Role Guards

All protected routes check user authentication and role permissions:

```typescript
<ProtectedRoute allowedRoles={['admin']}>
  <AdminDashboard />
</ProtectedRoute>
```

Unauthorized access attempts redirect to the user's appropriate dashboard.

## 🎯 Mock Data

The app uses mock JSON data stored in `src/data/mockData.ts`:

- **5 Patients** with varied statuses (Active, Isolated, MDR Positive)
- **3 Lab Results** including MDR detections
- **3 Alerts** with different severity levels
- **8 Devices** (wearable bands) with various statuses
- **4 Users** representing each role

### Swapping for Real APIs

To connect to a real backend:

1. Replace mock data fetching in `src/hooks/useData.ts`
2. Update mutation functions to call actual API endpoints
3. Add proper error handling and loading states
4. Implement real authentication (JWT, OAuth, etc.)

Example:

```typescript
// Before (mock)
const usePatients = () => {
  return useQuery({
    queryKey: ['patients'],
    queryFn: async () => {
      await delay(300);
      return mockPatients;
    }
  });
};

// After (real API)
const usePatients = () => {
  return useQuery({
    queryKey: ['patients'],
    queryFn: async () => {
      const response = await fetch('/api/patients');
      return response.json();
    }
  });
};
```

## 🎨 Customization

### Changing Colors

Edit `src/index.css` to modify the neon color palette:

```css
:root {
  --neon-cyan: 186 100% 50%;
  --neon-magenta: 320 100% 60%;
  /* ... other colors */
}
```

### Adding Animations

Use Tailwind's animation classes defined in `tailwind.config.ts`:

```tsx
<div className="animate-float">Floating element</div>
<div className="animate-pulse-glow">Glowing element</div>
```

### Button Variants

The design system includes custom button variants:

```tsx
<Button variant="neon">Neon Gradient</Button>
<Button variant="glass">Glass Morphic</Button>
<Button variant="success">Success Action</Button>
```

## 📱 Responsive Design

The app is fully responsive with breakpoints:

- **Mobile**: < 768px (single column layout)
- **Tablet**: 768px - 1024px (2 column grids)
- **Desktop**: > 1024px (full multi-column layout)

## 🔮 Future Enhancements

Ready for backend integration:

- **Real-time alerts** with WebSocket connections
- **Interactive ward map** with SVG manipulation
- **Contact tracing graphs** with D3.js/vis.js
- **File uploads** for lab CSV imports
- **Push notifications** for critical alerts
- **Analytics dashboards** with Recharts
- **Audit logging** for compliance
- **Multi-language support**

## 🐛 Troubleshooting

### Build Errors

If you encounter TypeScript errors:

```bash
npm run build
```

Check that all imports are correct and types are properly defined.

### Style Issues

If glass-morphic effects don't appear:

1. Ensure `backdrop-filter` is supported in your browser
2. Check that Tailwind CSS is properly configured
3. Clear browser cache and rebuild

## 📄 License

MIT License - feel free to use this project as a template for your own applications.

## 👥 Contributing

This is a demonstration project. For production use, implement:

- Real authentication with secure token storage
- API integration with proper error handling
- Input validation and sanitization
- Comprehensive testing (unit, integration, e2e)
- Security audits for RBAC implementation

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
