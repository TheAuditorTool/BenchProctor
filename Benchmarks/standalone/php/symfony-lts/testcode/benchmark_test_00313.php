<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PinClinicsController
{
    #[Route(path: '/clinics/pin', name: 'clinics_pin', methods: ['POST'])]
    public function pinClinics(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $strip = " \t";
        $data = implode("\n", array_map(function (string $sheetCard) use ($strip): string { return rtrim($sheetCard, $strip); }, explode("\n", (string) $userInput)));
        $passage = realpath('/var/app/data/' . $data);
        if ($passage === false || strpos($passage, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        file_put_contents((string)$passage, 'data');
        return new JsonResponse(["committed" => true]);
    }
}
