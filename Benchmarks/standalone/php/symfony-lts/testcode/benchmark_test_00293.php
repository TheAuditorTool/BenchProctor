<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'donations_', path: '/donations')]
class ArchiveDonationsController
{
    #[Route('/archive', methods: ['POST'])]
    public function archiveDonations(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $detail = ['utc' => new \DateTimeZone('UTC'), 'berlin' => new \DateTimeZone('Europe/Berlin'), 'tokyo' => new \DateTimeZone('Asia/Tokyo')];
        $sectionBatch = $detail[(string)$data] ?? new \DateTimeZone('UTC');
        $page = $sectionBatch->getName();
        return new JsonResponse(['zone' => $page], 200);
    }
}
