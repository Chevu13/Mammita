// Originalne fotografije sa @mammita_pizza, isečene bez tekstualnih prekrivača.
// Statički import daje Next.js-u dimenzije i blur placeholder.
import heroPizza from "@/assets/images/hero-pizza.jpg";
import pizzaiolo from "@/assets/images/pizzaiolo.jpg";
import pecNaDrva from "@/assets/images/pec-na-drva.jpg";
import pecZrno from "@/assets/images/pec-zrno.jpg";
import terasaGosti from "@/assets/images/terasa-gosti.jpg";
import terasaNoc from "@/assets/images/terasa-noc.jpg";
import jelovnik from "@/assets/images/jelovnik.jpg";
import capraBlu from "@/assets/images/capra-blu.jpg";
import mortadela from "@/assets/images/mortadela.jpg";
import prosciutto from "@/assets/images/prosciutto.jpg";
import rustica from "@/assets/images/rustica.jpg";
import prugna from "@/assets/images/prugna.jpg";
import rukola from "@/assets/images/rukola.jpg";
import panino from "@/assets/images/panino.jpg";
import terasaPizza from "@/assets/images/terasa-pizza.jpg";
import stoPizze from "@/assets/images/sto-pizze.jpg";
import enterijer from "@/assets/images/enterijer.jpg";
import testoSos from "@/assets/images/testo-sos.jpg";
import basta from "@/assets/images/basta.jpg";
import ulaz from "@/assets/images/ulaz.jpg";

export const img = {
  heroPizza, pizzaiolo, pecNaDrva, pecZrno, terasaGosti, terasaNoc, jelovnik,
  capraBlu, mortadela, prosciutto, rustica, prugna, rukola, panino,
  terasaPizza, stoPizze, enterijer, testoSos, basta, ulaz,
};

export type ImageKey = keyof typeof img;
