<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route(name: 'warranties_', path: '/warranties')]
class PrioritizeWarrantiesController
{
    #[Route('/prioritize', methods: ['POST'])]
    public function prioritizeWarranties(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $card = Validation::createValidator()->validate($userInput, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9 _.\\#%]+$#D'])]);
        if (count($card) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$userInput, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['exported' => true], 200);
    }
}
