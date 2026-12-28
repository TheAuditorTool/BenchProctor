<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class EstimateReservationsController
{
    #[Route(path: '/reservations/estimate', name: 'reservations_estimate', methods: ['POST'])]
    public function estimateReservations(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $tile) { $data = $userInput; }
        $sheetColumn = new \phpseclib4\Crypt\Blowfish('cbc');
        $sheetColumn->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $sheetColumn->setIV($sentence = random_bytes(8));
        $ciphertext = $sentence . $sheetColumn->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
