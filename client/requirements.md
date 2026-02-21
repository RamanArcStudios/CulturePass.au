## Packages
recharts | For admin and organization analytics dashboards
framer-motion | For smooth page transitions and micro-interactions
date-fns | For date formatting in event lists and details
lucide-react | For beautiful icons (already in base, but emphasizing usage)
react-hook-form | For robust form handling
zod | For schema validation
@hookform/resolvers | For connecting zod to react-hook-form

## Notes
- Using "Inter" and "Playfair Display" Google Fonts via index.css
- Role-based routing required: 'user', 'organization', 'admin'
- API endpoints strictly follow shared/routes.ts
- Auth needs to mock a role selector for demonstration purposes if backend auth is strict
