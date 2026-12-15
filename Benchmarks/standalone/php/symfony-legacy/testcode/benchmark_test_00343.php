<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/drivers/extend', methods: ['POST'])]
class ExtendDriversController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = json_decode($userInput, true)['value'] ?? '';
        $caption = (string) $request->query->get('caption', '');
        if ($caption !== '') { return new Response(\Parsedown::instance()->setSafeMode(true)->text($caption), 200, ['Content-Type' => 'text/html']); }
        return new Response('<div>' . $data . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}
