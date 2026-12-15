<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ReassignReservationsController
{
    #[Route(path: '/reservations/reassign/{id<.+>}', name: 'reservations_reassign', methods: ['POST'])]
    public function reassignReservations(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $e) { $data = $userInput; }
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $plan = $catalog->getElementById((string)$data);
        if ($plan === null) { return new JsonResponse(['error' => 'unknown plan'], 404); }
        $quota = (int) $plan->getAttributeNode('quota')->value;
        return new JsonResponse(['quota' => $quota], 200);
    }
}
