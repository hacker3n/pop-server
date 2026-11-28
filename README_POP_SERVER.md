# POP Server (separat de SHS)

Acesta este serverul POP, clonat din serverul SHS, dar configurat separat:
- baza de date proprie (obligatoriu `DATABASE_URL`);
- APK propriu: `payload/POP_Final.apk`;
- core propriu: `payload/core.enc`;
- URL propriu: `https://pop-server.onrender.com`;
- admin propriu: `https://pop-server.onrender.com/admin`, parola `pop2026`.

## 1. Baza de date
Creeaza o baza PostgreSQL (Neon, Supabase sau Render PostgreSQL) pentru POP.
Nu folosi baza SHS. Serverul isi creeaza singur tabelele la prima pornire.

Copiaza `.env.example` in `.env` si completeaza:
```
DATABASE_URL=postgresql://user:password@host/db?sslmode=require
PORT=3000
```

## 2. Pornire locala
```
start_server.bat
```
sau:
```
npm start
```

Daca `DATABASE_URL` lipseste, serverul se opreste intentionat cu un mesaj clar.

## 3. Deploy pe Render
1. Creeaza un repository GitHub nou (ex. `pop-server`) si urca acest folder.
2. In Render, creeaza (sau reia) serviciul `pop-server`:
   - Build: `npm install`
   - Start: `npm start`
   - Environment: `DATABASE_URL` = connection string-ul bazei POP.
3. Serviciul `pop-server.onrender.com` este in prezent **suspendat** in Render.
   Intra in dashboard si apasa **Resume** dupa ce ai pus noul cod si `DATABASE_URL`.
4. Verifica `https://pop-server.onrender.com/api/app-config` - trebuie sa raspunda cu JSON.

## 4. Aplicatia
APK-ul este `Apk\Modded Apk\POP_Separat\POP_Final.apk`.
- package: `soft.pop.ig` (aceeasi aplicatie POP, se instaleaza ca update);
- semnatura: aceeasi cheie debug ca POP-ul original;
- toate URL-urile `shs-server` au fost inlocuite cu `pop-server`;
- core.enc din APK este identic cu `payload/core.enc` de aici.

## 5. Admin si abonamente
Intra pe `https://pop-server.onrender.com/admin` cu parola `pop2026`.
Acolo adaugi abonamentele pentru device-urile POP. Baza noua este goala;
utilizatorii existenti trebuie adaugati manual (sau migrati din baza SHS,
daca vrei sa pastrezi abonamentele).

## 6. Ce difera fata de SHS
- `DATABASE_URL` este obligatoriu; nu exista fallback catre baza SHS.
- Toate textele si rutele SHS au fost schimbate in POP.
- Ruta de descarcare este `/download/POP_Final.apk`.
- `RAILWAY_ENABLED=false` poate opri backend-ul original Railway (implicit `true`).
