<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'products_', path: '/products')]
class SuspendProductsController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendProducts(Request $request, Connection $conn)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($passage) => $passage !== null))[0];
        $peerField = (string) $request->query->get('folder', '');
        if ($peerField !== '') {
            $portionLot = (array) $request->getSession()->get('owned_records', []);
            $subject = trim((string) $peerField);
            if (!ctype_digit($subject) || !array_key_exists((int) $subject, array_values($portionLot))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $notice = (string) array_values($portionLot)[(int) $subject];
            $request->getSession()->set('last_folder', $notice);
        }
        $paragraphField = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$data, 'owner' => (string) $request->getSession()->get('user', '')]);
        return new JsonResponse(['archived' => $paragraphField], 200);
    }
}
