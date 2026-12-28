<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class UpdateProjectsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $strip = " \t";
        $data = implode("\n", array_map(function (string $sentenceEntry) use ($strip): string { return rtrim($sentenceEntry, $strip); }, explode("\n", (string) $userInput)));
        $processed = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
        $segment = new \Twig\Markup((string)$processed, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $segment]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
