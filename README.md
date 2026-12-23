# Ferro Gym Log

App per registrare gli allenamenti: serie, chili e ripetizioni, timer di recupero, rank di forza per muscolo, calendario e temi.

I dati restano nel browser di chi la usa.

## Modello 3D

Il corpo delle animazioni (`atleta3.bin`) è costruito con [MakeHuman](http://www.makehumancommunity.org/), licenza [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.it); la posizione e il rilievo dei muscoli vengono da BodyParts3D.

`corpo.bin` e le etichette dei muscoli in `atleta3.bin` derivano da [BodyParts3D](https://lifesciencedb.jp/bp3d/) © The Database Center for Life Science (DBCLS), licenza [CC BY-SA 2.1 JP](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en). Modifiche: selezione dei muscoli superficiali e di alcune ossa, semplificazione delle mesh, quantizzazione; per `atleta3.bin` il trasferimento delle etichette sul corpo MakeHuman e la divisione in capi muscolari. I file `corpo.bin` e `atleta3.bin` sono distribuiti con la stessa licenza.

## Struttura dei file
- `index.html`: struttura della pagina
- `stile.css`: stile
- `app.js`: logica dell'app
- `movimenti.js`: animazioni 3D degli esercizi (scheletro, attrezzi, un movimento per ogni esercizio; in testa al file c'è come aggiungerne uno)
- `atleta3.bin`: il corpo usato dalle animazioni (`atleta2.bin` è la versione precedente, tenuta per chi non ha ancora aggiornato)
- `corpo.bin`: il modello anatomico dei rank
