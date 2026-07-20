// // import { useState } from 'react'
// // import { useForm } from 'react-hook-form'
// // import { zodResolver } from '@hookform/resolvers/zod'
// // import { useNavigate, useLocation, Navigate } from 'react-router-dom'
// // import { motion } from 'framer-motion'
// // import { Mail, Lock, Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react'

// // import { useAuth } from '@/context/AuthContext'
// // import { ROLE_HOME_ROUTE, DEMO_USERS } from '@/data/roles'
// // import { loginSchema } from './loginSchema'
// // import { cn } from '@/utils/cn'

// // function LoginPage() {
// //   const { login, isAuthenticated, role } = useAuth()
// //   const navigate = useNavigate()
// //   const location = useLocation()
// //   const [showPassword, setShowPassword] = useState(false)
// //   const [serverError, setServerError] = useState('')

// //   const {
// //     register,
// //     handleSubmit,
// //     formState: { errors, isSubmitting },
// //   } = useForm({
// //     resolver: zodResolver(loginSchema),
// //     defaultValues: { email: '', password: '' },
// //   })

// //   // Already logged in — don't show the login screen again.
// //   if (isAuthenticated) {
// //     return <Navigate to={ROLE_HOME_ROUTE[role] ?? '/login'} replace />
// //   }

// //   const onSubmit = async (values) => {
// //     setServerError('')
// //     try {
// //       const user = await login(values)
// //       const redirectTo = location.state?.from?.pathname ?? ROLE_HOME_ROUTE[user.role]
// //       navigate(redirectTo, { replace: true })
// //     } catch (err) {
// //       setServerError(err.message || 'Something went wrong. Please try again.')
// //     }
// //   }

// //   return (
// //     <div className="min-h-screen grid lg:grid-cols-2 bg-white">
// //       {/* Brand panel */}
// //       <div className="hidden lg:flex relative flex-col justify-between bg-sidebar text-white p-12 overflow-hidden">
// //         <div
// //           className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20 blur-3xl"
// //           style={{ background: 'radial-gradient(circle, var(--color-primary), transparent 70%)' }}
// //         />
// //         <div
// //           className="pointer-events-none absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10 blur-3xl"
// //           style={{ background: 'radial-gradient(circle, var(--color-primary), transparent 70%)' }}
// //         />

// //         <div className="relative flex items-center gap-2">
// //           <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center font-bold text-sidebar">
// //             A
// //           </div>
// //           <span className="text-lg font-semibold tracking-tight">ABHEEPAY</span>
// //         </div>

// //         <motion.div
// //           initial={{ opacity: 0, y: 12 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.5, ease: 'easeOut' }}
// //           className="relative max-w-md"
// //         >
// //           <p className="text-sm font-medium tracking-[0.2em] text-primary uppercase mb-4">
// //             Fast Secure Payment
// //           </p>
// //           <h1 className="text-4xl font-semibold leading-tight mb-4">
// //             One portal for every merchant, franchise and transaction.
// //           </h1>
// //           <p className="text-white/60 text-sm leading-relaxed">
// //             Manage settlements, monitor transactions and grow your payment
// //             network — all from a single, secure business dashboard.
// //           </p>
// //         </motion.div>

// //         <div className="relative flex items-center gap-2 text-white/50 text-xs">
// //           <ShieldCheck size={16} className="text-primary" />
// //           <span>256-bit encrypted · PCI DSS compliant infrastructure</span>
// //         </div>
// //       </div>

// //       {/* Form panel */}
// //       <div className="flex items-center justify-center p-6 sm:p-12">
// //         <motion.div
// //           initial={{ opacity: 0, y: 8 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.4, ease: 'easeOut' }}
// //           className="w-full max-w-sm"
// //         >
// //           <div className="lg:hidden flex items-center gap-2 mb-10">
// //             <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center font-bold text-sidebar">
// //               A
// //             </div>
// //             <span className="text-lg font-semibold tracking-tight text-text-primary">
// //               ABHEEPAY
// //             </span>
// //           </div>

// //           <h2 className="text-2xl font-semibold text-text-primary">Sign in</h2>
// //           <p className="text-text-secondary text-sm mt-1.5 mb-8">
// //             Enter your credentials to access your dashboard.
// //           </p>

// //           <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
// //             <div>
// //               <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1.5">
// //                 Email address
// //               </label>
// //               <div className="relative">
// //                 <Mail
// //                   size={18}
// //                   className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
// //                 />
// //                 <input
// //                   id="email"
// //                   type="email"
// //                   autoComplete="email"
// //                   placeholder="you@abheepay.com"
// //                   {...register('email')}
// //                   className={cn(
// //                     'w-full h-11 pl-11 pr-4 rounded-xl border bg-light-bg text-sm text-text-primary',
// //                     'placeholder:text-text-muted outline-none transition-colors',
// //                     'focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10',
// //                     errors.email ? 'border-danger' : 'border-border',
// //                   )}
// //                 />
// //               </div>
// //               {errors.email && (
// //                 <p className="text-danger text-xs mt-1.5">{errors.email.message}</p>
// //               )}
// //             </div>

// //             <div>
// //               <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-1.5">
// //                 Password
// //               </label>
// //               <div className="relative">
// //                 <Lock
// //                   size={18}
// //                   className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
// //                 />
// //                 <input
// //                   id="password"
// //                   type={showPassword ? 'text' : 'password'}
// //                   autoComplete="current-password"
// //                   placeholder="••••••••"
// //                   {...register('password')}
// //                   className={cn(
// //                     'w-full h-11 pl-11 pr-11 rounded-xl border bg-light-bg text-sm text-text-primary',
// //                     'placeholder:text-text-muted outline-none transition-colors',
// //                     'focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10',
// //                     errors.password ? 'border-danger' : 'border-border',
// //                   )}
// //                 />
// //                 <button
// //                   type="button"
// //                   onClick={() => setShowPassword((v) => !v)}
// //                   className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary cursor-pointer"
// //                   aria-label={showPassword ? 'Hide password' : 'Show password'}
// //                 >
// //                   {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
// //                 </button>
// //               </div>
// //               {errors.password && (
// //                 <p className="text-danger text-xs mt-1.5">{errors.password.message}</p>
// //               )}
// //             </div>

// //             <div className="flex items-center justify-between text-sm">
// //               <label className="flex items-center gap-2 text-text-secondary cursor-pointer select-none">
// //                 <input type="checkbox" className="rounded border-border accent-primary" />
// //                 Remember me
// //               </label>
// //               <button type="button" className="text-primary font-medium hover:underline cursor-pointer">
// //                 Forgot password?
// //               </button>
// //             </div>

// //             {serverError && (
// //               <div className="rounded-xl bg-danger-bg text-danger text-sm px-4 py-3">
// //                 {serverError}
// //               </div>
// //             )}

// //             <button
// //               type="submit"
// //               disabled={isSubmitting}
// //               className={cn(
// //                 'w-full h-11 rounded-xl bg-primary text-sidebar font-semibold text-sm',
// //                 'flex items-center justify-center gap-2 transition-opacity cursor-pointer',
// //                 'hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed',
// //               )}
// //             >
// //               {isSubmitting && <Loader2 size={16} className="animate-spin" />}
// //               {isSubmitting ? 'Signing in…' : 'Sign in'}
// //             </button>
// //           </form>

// //           {/* TEMPORARY — remove once the real backend endpoint is live. */}
// //           <div className="mt-8 rounded-xl border border-border bg-light-bg px-4 py-3 text-xs text-text-secondary">
// //             <p className="font-medium text-text-primary mb-1.5">Demo accounts (no backend yet)</p>
// //             {DEMO_USERS.map((u) => (
// //               <p key={u.email}>
// //                 {u.role.replace('_', ' ')}: <span className="text-text-primary">{u.email}</span> /{' '}
// //                 <span className="text-text-primary">{u.password}</span>
// //               </p>
// //             ))}
// //           </div>
// //         </motion.div>
// //       </div>
// //     </div>
// //   )
// // }

// // export default LoginPage





// // import { useState } from 'react'
// // import { useForm } from 'react-hook-form'
// // import { zodResolver } from '@hookform/resolvers/zod'
// // import { useNavigate, useLocation, Navigate } from 'react-router-dom'
// // import { motion } from 'framer-motion'
// // import { Mail, Lock, Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react'

// // import { useAuth } from '@/context/AuthContext'
// // import { ROLE_HOME_ROUTE, DEMO_USERS } from '@/data/roles'
// // import { loginSchema } from './loginSchema'
// // import { cn } from '@/utils/cn'

// // function LoginPage() {
// //   const { login, isAuthenticated, role } = useAuth()
// //   const navigate = useNavigate()
// //   const location = useLocation()
// //   const [showPassword, setShowPassword] = useState(false)
// //   const [serverError, setServerError] = useState('')

// //   const {
// //     register,
// //     handleSubmit,
// //     formState: { errors, isSubmitting },
// //   } = useForm({
// //     resolver: zodResolver(loginSchema),
// //     defaultValues: { email: '', password: '' },
// //   })

// //   // Already logged in — don't show the login screen again.
// //   if (isAuthenticated) {
// //     return <Navigate to={ROLE_HOME_ROUTE[role] ?? '/login'} replace />
// //   }

// //   const onSubmit = async (values) => {
// //     setServerError('')
// //     try {
// //       const user = await login(values)
// //       const redirectTo = location.state?.from?.pathname ?? ROLE_HOME_ROUTE[user.role]
// //       navigate(redirectTo, { replace: true })
// //     } catch (err) {
// //       setServerError(err.message || 'Something went wrong. Please try again.')
// //     }
// //   }

// //   return (
// //     <div className="min-h-screen grid sm:grid-cols-2 bg-white">
// //       {/* Brand panel */}
// //       <div className="hidden sm:flex relative flex-col justify-between bg-sidebar text-white p-12 overflow-hidden">
// //         <div
// //           className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-20 blur-2xl"
// //           style={{ background: 'radial-gradient(circle, var(--color-primary), transparent 70%)' }}
// //         />
// //         <div
// //           className="pointer-events-none absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10 blur-2xl"
// //           style={{ background: 'radial-gradient(circle, var(--color-primary), transparent 70%)' }}
// //         />

// //         <div className="relative flex items-center gap-2">
// //           <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center font-bold text-sidebar">
// //             A
// //           </div>
// //           <span className="text-lg font-semibold tracking-tight">ABHEEPAY</span>
// //         </div>

// //         <motion.div
// //           initial={{ opacity: 0, y: 8 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.5, ease: 'easeOut' }}
// //           className="relative max-w-md"
// //         >
// //           <p className="text-sm font-medium tracking-[0.2em] text-primary uppercase mb-4">
// //             Fast Secure Payment
// //           </p>
// //           <h1 className="text-4xl font-semibold leading-tight mb-4">
// //             One portal for every merchant, franchise and transaction.
// //           </h1>
// //           <p className="text-white/60 text-sm leading-relaxed">
// //             Manage settlements, monitor transactions and grow your payment
// //             network — all from a single, secure business dashboard.
// //           </p>
// //         </motion.div>

// //         <div className="relative flex items-center gap-2 text-white/50 text-xs">
// //           <ShieldCheck size={16} className="text-primary" />
// //           <span>256-bit encrypted · PCI DSS compliant infrastructure</span>
// //         </div>
// //       </div>

// //       {/* Form panel */}
// //       <div className="flex items-center justify-center p-6 sm:p-12">
// //         <motion.div
// //           initial={{ opacity: 0, y: 6 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.4, ease: 'easeOut' }}
// //           className="w-full max-w-sm sm:max-w-[35rem]"
// //         >
// //           <div className="sm:hidden flex items-center gap-1.5 mb-6">
// //             <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center font-bold text-sidebar text-sm">
// //               A
// //             </div>
// //             <span className="text-base font-semibold tracking-tight text-text-primary">
// //               ABHEEPAY
// //             </span>
// //           </div>

// //           <h2 className="text-2xl font-semibold text-text-primary">Sign in</h2>
// //           <p className="text-text-secondary text-sm mt-1.5 mb-8">
// //             Enter your credentials to access your dashboard.
// //           </p>

// //           <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
// //             <div>
// //               <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1.5">
// //                 Email address
// //               </label>
// //               <div className="relative">
// //                 <Mail
// //                   size={18}
// //                   className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
// //                 />
// //                 <input
// //                   id="email"
// //                   type="email"
// //                   autoComplete="email"
// //                   placeholder="you@abheepay.com"
// //                   {...register('email')}
// //                   className={cn(
// //                     'w-full h-11 pl-11 pr-4 rounded-xl border bg-light-bg text-sm text-text-primary',
// //                     'placeholder:text-text-muted outline-none transition-colors',
// //                     'focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10',
// //                     errors.email ? 'border-danger' : 'border-border',
// //                   )}
// //                 />
// //               </div>
// //               {errors.email && (
// //                 <p className="text-danger text-[11px] mt-1">{errors.email.message}</p>
// //               )}
// //             </div>

// //             <div>
// //               <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-1.5">
// //                 Password
// //               </label>
// //               <div className="relative">
// //                 <Lock
// //                   size={18}
// //                   className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
// //                 />
// //                 <input
// //                   id="password"
// //                   type={showPassword ? 'text' : 'password'}
// //                   autoComplete="current-password"
// //                   placeholder="••••••••"
// //                   {...register('password')}
// //                   className={cn(
// //                     'w-full h-11 pl-11 pr-11 rounded-xl border bg-light-bg text-sm text-text-primary',
// //                     'placeholder:text-text-muted outline-none transition-colors',
// //                     'focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10',
// //                     errors.password ? 'border-danger' : 'border-border',
// //                   )}
// //                 />
// //                 <button
// //                   type="button"
// //                   onClick={() => setShowPassword((v) => !v)}
// //                   className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary cursor-pointer"
// //                   aria-label={showPassword ? 'Hide password' : 'Show password'}
// //                 >
// //                   {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
// //                 </button>
// //               </div>
// //               {errors.password && (
// //                 <p className="text-danger text-[11px] mt-1">{errors.password.message}</p>
// //               )}
// //             </div>

// //             <div className="flex items-center justify-between text-sm">
// //               <label className="flex items-center gap-2 text-text-secondary cursor-pointer select-none">
// //                 <input type="checkbox" className="rounded border-border accent-primary" />
// //                 Remember me
// //               </label>
// //               <button type="button" className="text-primary font-medium hover:underline cursor-pointer">
// //                 Forgot password?
// //               </button>
// //             </div>

// //             {serverError && (
// //               <div className="rounded-xl bg-danger-bg text-danger text-sm px-4 py-3">
// //                 {serverError}
// //               </div>
// //             )}

// //             <button
// //               type="submit"
// //               disabled={isSubmitting}
// //               className={cn(
// //                 'w-full h-11 rounded-xl bg-primary text-sidebar font-semibold text-sm',
// //                 'flex items-center justify-center gap-2 transition-opacity cursor-pointer',
// //                 'hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed',
// //               )}
// //             >
// //               {isSubmitting && <Loader2 size={16} className="animate-spin" />}
// //               {isSubmitting ? 'Signing in…' : 'Sign in'}
// //             </button>
// //           </form>

// //           {/* TEMPORARY — remove once the real backend endpoint is live. */}
// //           <div className="mt-8 rounded-xl border border-border bg-light-bg px-4 py-3 text-xs text-text-secondary">
// //             <p className="font-medium text-text-primary mb-1.5">Demo accounts (no backend yet)</p>
// //             {DEMO_USERS.map((u) => (
// //               <p key={u.email}>
// //                 {u.role.replace('_', ' ')}: <span className="text-text-primary">{u.email}</span> /{' '}
// //                 <span className="text-text-primary">{u.password}</span>
// //               </p>
// //             ))}
// //           </div>
// //         </motion.div>
// //       </div>
// //     </div>
// //   )
// // }

// // export default LoginPage









// import { useState } from 'react'
// import { useForm } from 'react-hook-form'
// import { zodResolver } from '@hookform/resolvers/zod'
// import { useNavigate, useLocation, Navigate } from 'react-router-dom'
// import { motion } from 'framer-motion'
// import { Mail, Lock, Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react'

// import { useAuth } from '@/context/AuthContext'
// import { ROLE_HOME_ROUTE, DEMO_USERS } from '@/data/roles'
// import { loginSchema } from './loginSchema'
// import { cn } from '@/utils/cn'

// function LoginPage() {
//   const { login, isAuthenticated, role } = useAuth()
//   const navigate = useNavigate()
//   const location = useLocation()
//   const [showPassword, setShowPassword] = useState(false)
//   const [serverError, setServerError] = useState('')

//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm({
//     resolver: zodResolver(loginSchema),
//     defaultValues: { email: '', password: '' },
//   })

//   // Already logged in — don't show the login screen again.
//   if (isAuthenticated) {
//     return <Navigate to={ROLE_HOME_ROUTE[role] ?? '/login'} replace />
//   }

//   const onSubmit = async (values) => {
//     setServerError('')
//     try {
//       const user = await login(values)
//       const redirectTo = location.state?.from?.pathname ?? ROLE_HOME_ROUTE[user.role]
//       navigate(redirectTo, { replace: true })
//     } catch (err) {
//       setServerError(err.message || 'Something went wrong. Please try again.')
//     }
//   }

//   return (
//     <div className="min-h-screen grid sm:grid-cols-2 bg-white">
//       {/* Brand panel */}
//       <div className="hidden sm:flex relative flex-col justify-between bg-sidebar text-white p-8 overflow-hidden">
//         <div
//           className="pointer-events-none absolute -top-11 -right-11 w-44 h-44 rounded-full opacity-20 blur-xl"
//           style={{ background: 'radial-gradient(circle, var(--color-primary), transparent 70%)' }}
//         />
//         <div
//           className="pointer-events-none absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-10 blur-xl"
//           style={{ background: 'radial-gradient(circle, var(--color-primary), transparent 70%)' }}
//         />

//         <div className="relative flex items-center gap-1.5">
//           <div className="w-6 h-6 rounded-lg bg-primary flex items-center justify-center font-bold text-sidebar text-xs">
//             A
//           </div>
//           <span className="text-base font-semibold tracking-tight">ABHEEPAY</span>
//         </div>

//         <motion.div
//           initial={{ opacity: 0, y: 5 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, ease: 'easeOut' }}
//           className="relative max-w-sm"
//         >
//           <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase mb-3">
//             Fast Secure Payment
//           </p>
//           <h1 className="text-2xl font-semibold leading-tight mb-3">
//             One portal for every merchant, franchise and transaction.
//           </h1>
//           <p className="text-white/60 text-xs leading-relaxed">
//             Manage settlements, monitor transactions and grow your payment
//             network — all from a single, secure business dashboard.
//           </p>
//         </motion.div>

//         <div className="relative flex items-center gap-1.5 text-white/50 text-[11px]">
//           <ShieldCheck size={11} className="text-primary" />
//           <span>256-bit encrypted · PCI DSS compliant infrastructure</span>
//         </div>
//       </div>

//       {/* Form panel */}
//       <div className="flex items-center justify-center p-4 sm:p-8">
//         <motion.div
//           initial={{ opacity: 0, y: 4 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.4, ease: 'easeOut' }}
//           className="w-full max-w-xs sm:max-w-[23rem]"
//         >
//           <div className="sm:hidden flex items-center gap-1 mb-4">
//             <div className="w-5 h-5 rounded-md bg-primary flex items-center justify-center font-bold text-sidebar text-[11px]">
//               A
//             </div>
//             <span className="text-sm font-semibold tracking-tight text-text-primary">
//               ABHEEPAY
//             </span>
//           </div>

//           <h2 className="text-lg font-semibold text-text-primary">Sign in</h2>
//           <p className="text-text-secondary text-xs mt-1 mb-5">
//             Enter your credentials to access your dashboard.
//           </p>

//           <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3.5">
//             <div>
//               <label htmlFor="email" className="block text-xs font-medium text-text-primary mb-1">
//                 Email address
//               </label>
//               <div className="relative">
//                 <Mail
//                   size={13}
//                   className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted"
//                 />
//                 <input
//                   id="email"
//                   type="email"
//                   autoComplete="email"
//                   placeholder="you@abheepay.com"
//                   {...register('email')}
//                   className={cn(
//                     'w-full h-9 pl-8 pr-3 rounded-lg border bg-light-bg text-xs text-text-primary',
//                     'placeholder:text-text-muted outline-none transition-colors',
//                     'focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10',
//                     errors.email ? 'border-danger' : 'border-border',
//                   )}
//                 />
//               </div>
//               {errors.email && (
//                 <p className="text-danger text-[10px] mt-0.5">{errors.email.message}</p>
//               )}
//             </div>

//             <div>
//               <label htmlFor="password" className="block text-xs font-medium text-text-primary mb-1">
//                 Password
//               </label>
//               <div className="relative">
//                 <Lock
//                   size={13}
//                   className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted"
//                 />
//                 <input
//                   id="password"
//                   type={showPassword ? 'text' : 'password'}
//                   autoComplete="current-password"
//                   placeholder="••••••••"
//                   {...register('password')}
//                   className={cn(
//                     'w-full h-9 pl-8 pr-8 rounded-lg border bg-light-bg text-xs text-text-primary',
//                     'placeholder:text-text-muted outline-none transition-colors',
//                     'focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10',
//                     errors.password ? 'border-danger' : 'border-border',
//                   )}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword((v) => !v)}
//                   className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary cursor-pointer"
//                   aria-label={showPassword ? 'Hide password' : 'Show password'}
//                 >
//                   {showPassword ? <EyeOff size={13} /> : <Eye size={13} />}
//                 </button>
//               </div>
//               {errors.password && (
//                 <p className="text-danger text-[10px] mt-0.5">{errors.password.message}</p>
//               )}
//             </div>

//             <div className="flex items-center justify-between text-xs">
//               <label className="flex items-center gap-1.5 text-text-secondary cursor-pointer select-none">
//                 <input type="checkbox" className="rounded border-border accent-primary w-3.5 h-3.5" />
//                 Remember me
//               </label>
//               <button type="button" className="text-primary font-medium hover:underline cursor-pointer">
//                 Forgot password?
//               </button>
//             </div>

//             {serverError && (
//               <div className="rounded-lg bg-danger-bg text-danger text-xs px-3 py-2">
//                 {serverError}
//               </div>
//             )}

//             <button
//               type="submit"
//               disabled={isSubmitting}
//               className={cn(
//                 'w-full h-9 rounded-lg bg-primary text-sidebar font-semibold text-xs',
//                 'flex items-center justify-center gap-1.5 transition-opacity cursor-pointer',
//                 'hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed',
//               )}
//             >
//               {isSubmitting && <Loader2 size={13} className="animate-spin" />}
//               {isSubmitting ? 'Signing in…' : 'Sign in'}
//             </button>
//           </form>

//           {/* TEMPORARY — remove once the real backend endpoint is live. */}
//           <div className="mt-5 rounded-lg border border-border bg-light-bg px-3 py-2 text-[11px] text-text-secondary">
//             <p className="font-medium text-text-primary mb-1">Demo accounts (no backend yet)</p>
//             {DEMO_USERS.map((u) => (
//               <p key={u.email}>
//                 {u.role.replace('_', ' ')}: <span className="text-text-primary">{u.email}</span> /{' '}
//                 <span className="text-text-primary">{u.password}</span>
//               </p>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   )
// }

// export default LoginPage









import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react'

import { useAuth } from '@/context/AuthContext'
import { ROLE_HOME_ROUTE, DEMO_USERS } from '@/data/roles'
import { loginSchema } from './loginSchema'
import { cn } from '@/utils/cn'

function LoginPage() {
  const { login, isAuthenticated, role } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  // Already logged in — don't show the login screen again.
  if (isAuthenticated) {
    return <Navigate to={ROLE_HOME_ROUTE[role] ?? '/login'} replace />
  }

  const onSubmit = async (values) => {
    setServerError('')
    try {
      const user = await login(values)
      const redirectTo = location.state?.from?.pathname ?? ROLE_HOME_ROUTE[user.role]
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setServerError(err.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <div className="min-h-screen grid sm:grid-cols-2 bg-white">
      {/* Brand panel */}
      <div className="hidden sm:flex sm:h-screen sm:sticky sm:top-0 relative flex-col justify-between bg-sidebar text-white p-7 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20 blur-xl"
          style={{ background: 'radial-gradient(circle, var(--color-primary), transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 w-28 h-28 rounded-full opacity-10 blur-xl"
          style={{ background: 'radial-gradient(circle, var(--color-primary), transparent 70%)' }}
        />

        <div className="relative flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-md bg-primary flex items-center justify-center font-bold text-sidebar text-[11px]">
            A
          </div>
          <span className="text-sm font-semibold tracking-tight">ABHEEPAY</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative max-w-[19rem]"
        >
          <p className="text-[11px] font-medium tracking-[0.2em] text-primary uppercase mb-2.5">
            Fast Secure Payment
          </p>
          <h1 className="text-xl font-semibold leading-tight mb-2.5">
            One portal for every transaction solutions.
          </h1>
          <p className="text-white/60 text-[11px] leading-relaxed">
            Manage settlements, monitor transactions and grow your payment
            network — all from a single, secure business dashboard.
          </p>
        </motion.div>
{/* 
        <div className="relative flex items-center gap-1.5 text-white/50 text-[10px]">
          <ShieldCheck size={10} className="text-primary" />
          <span>256-bit encrypted · PCI DSS compliant infrastructure</span>
        </div> */}
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-3.5 sm:p-3">
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full max-w-[18rem] sm:max-w-[20.5rem]"
        >
          <div className="sm:hidden flex items-center gap-1 mb-3.5">
            <div className="w-4 h-4 rounded-md bg-primary flex items-center justify-center font-bold text-sidebar text-[10px]">
              A
            </div>
            <span className="text-xs font-semibold tracking-tight text-text-primary">
              ABHEEPAY
            </span>
          </div>

          <h2 className="text-base font-semibold text-text-primary">Sign in</h2>
          <p className="text-text-secondary text-[11px] mt-1 mb-4">
            Enter your credentials to access your dashboard.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
            <div>
              <label htmlFor="email" className="block text-[11px] font-medium text-text-primary mb-1">
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={12}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted"
                />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@abheepay.com"
                  {...register('email')}
                  className={cn(
                    'w-full h-8 pl-7 pr-2.5 rounded-lg border bg-light-bg text-[11px] text-text-primary',
                    'placeholder:text-text-muted outline-none transition-colors',
                    'focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10',
                    errors.email ? 'border-danger' : 'border-border',
                  )}
                />
              </div>
              {errors.email && (
                <p className="text-danger text-[10px] mt-0.5">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-[11px] font-medium text-text-primary mb-1">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={12}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted"
                />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  {...register('password')}
                  className={cn(
                    'w-full h-8 pl-7 pr-7 rounded-lg border bg-light-bg text-[11px] text-text-primary',
                    'placeholder:text-text-muted outline-none transition-colors',
                    'focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10',
                    errors.password ? 'border-danger' : 'border-border',
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={12} /> : <Eye size={12} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-danger text-[10px] mt-0.5">{errors.password.message}</p>
              )}
            </div>

            <div className="flex items-center justify-between text-[11px]">
              <label className="flex items-center gap-1.5 text-text-secondary cursor-pointer select-none">
                <input type="checkbox" className="rounded border-border accent-primary w-3 h-3" />
                Remember me
              </label>
              <button type="button" className="text-primary font-medium hover:underline cursor-pointer">
                Forgot password?
              </button>
            </div>

            {serverError && (
              <div className="rounded-lg bg-danger-bg text-danger text-[11px] px-2.5 py-1.5">
                {serverError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                'w-full h-8 rounded-lg bg-primary text-sidebar font-semibold text-[11px]',
                'flex items-center justify-center gap-1.5 transition-opacity cursor-pointer',
                'hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed',
              )}
            >
              {isSubmitting && <Loader2 size={12} className="animate-spin" />}
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          {/* TEMPORARY — remove once the real backend endpoint is live. */}
          <div className="mt-4 rounded-lg border border-border bg-light-bg px-2.5 py-1.5 text-[10px] text-text-secondary">
            <p className="font-medium text-text-primary mb-1">Demo accounts (no backend yet)</p>
            {DEMO_USERS.map((u) => (
              <p key={u.email}>
                {u.role.replace('_', ' ')}: <span className="text-text-primary">{u.email}</span> /{' '}
                <span className="text-text-primary">{u.password}</span>
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default LoginPage
