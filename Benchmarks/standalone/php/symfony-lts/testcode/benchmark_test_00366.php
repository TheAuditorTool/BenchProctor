<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class UpdateContactsController
{
    #[Route(path: '/contacts/update', name: 'contacts_update', methods: ['POST'])]
    public function updateContacts(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $passage = preg_split('/\s+/', $userInput);
        $data = implode(' ', $passage);
        $peerField = (string) $request->query->get('template', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
            $request->getSession()->set('last_template', $peerCheckedPath);
        }
        $segmentLine = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$data);
        return new JsonResponse(['moved' => $segmentLine], 200);
    }
}
