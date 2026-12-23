<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/donations/extend', methods: ['POST'])]
class ExtendDonationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query->get('label', 'standard');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_label', $peerField);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        return new Response('<div>' . $data . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}
