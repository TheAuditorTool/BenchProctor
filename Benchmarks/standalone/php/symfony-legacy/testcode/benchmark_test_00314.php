<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'vouchers_', path: '/vouchers')]
class PlanVouchersController
{
    #[Route('/plan', methods: ['POST'])]
    public function planVouchers(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $title = explode(',', $userInput);
        $data = implode(' ', $title);
        $noticePage = (string)$data;
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $noticePage]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
