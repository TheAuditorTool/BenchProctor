<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class ReopenCoursesController
{
    public function reopenCourses(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->query->get('banner', '');
        if ($peerField !== '') {
            $segment = htmlspecialchars($peerField, ENT_QUOTES, 'UTF-8');
            return new Response($segment, 200, ['Content-Type' => 'text/html']);
        }
        $elementLot = new \Twig\Markup((string)$data, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $elementLot]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
