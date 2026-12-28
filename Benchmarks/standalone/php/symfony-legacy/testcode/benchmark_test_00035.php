<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/products/pin', methods: ['POST'])]
class PinProductsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $fieldUnit = " \t";
        $data = implode("\n", array_map(function (string $extent) use ($fieldUnit): string { return rtrim($extent, $fieldUnit); }, explode("\n", (string) $userInput)));
        $column = new \Twig\Markup((string)$data, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $column]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
