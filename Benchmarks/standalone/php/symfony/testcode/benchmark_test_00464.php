<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'programs_', path: '/programs')]
class ReviewProgramsController
{
    #[Route('/review', methods: ['POST'])]
    public function reviewPrograms(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $section = $catalog->getElementById((string)$data);
        if ($section !== null) {
            $recordItem = (int) $section->getAttributeNode('quota')->value;
        } else { return new JsonResponse(['error' => 'unknown plan'], 404); }
        return new JsonResponse(['quota' => $recordItem], 200);
    }
}
