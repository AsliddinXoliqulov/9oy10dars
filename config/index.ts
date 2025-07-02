import { AuthOptions } from "next-auth"
import GithubProvider from "next-auth/providers/github"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions: AuthOptions = {
  providers: [
    GithubProvider({
      clientId: "Ov23linIzK9vrZhXVd8b" as string,
      clientSecret: "5a53ffd24cc360d6c8c49a9339eb0d0aa3030c78" as string,
    }),
    GoogleProvider({
      clientId: "151711752-klg95lkn2vdhl5p8igctp118ppsgu8lv.apps.googleusercontent.com" as string,
      clientSecret: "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" as string,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "email@example.com" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        if (credentials?.email && credentials?.password) {
          return {
            id: Date.now().toString(),
            name: credentials.email.split("@")[0],
            email: credentials.email,
            image: "/user.png"
          };
        }
        return null;
      }
    }),
  ],
}
