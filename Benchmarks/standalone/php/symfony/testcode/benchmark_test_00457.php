<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class ArchiveClinicsController
{
    #[Route(path: '/clinics/archive', name: 'clinics_archive', methods: ['POST'])]
    public function archiveClinics(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = hex2bin($userInput);
        $title = max(0, min((int)$data, 1048576));
        $slotLine = (int) $title;
        $tile = intval($slotLine * 1999);
        return new JsonResponse(['line_total_cents' => $tile], 200);
    }
}
