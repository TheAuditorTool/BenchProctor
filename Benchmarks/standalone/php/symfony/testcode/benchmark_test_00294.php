<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class ExtendWishlistsController
{
    #[Route(path: '/wishlists/extend', name: 'wishlists_extend', methods: ['POST'])]
    public function extendWishlists(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        if (!preg_match('#^[a-zA-Z0-9 _.%~\\-]+#', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $data . "']/email)");
        return new JsonResponse(['email' => $email], 200);
    }
}
