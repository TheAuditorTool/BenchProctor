<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class SuspendSubscriptionsController
{
    #[Route(path: '/subscriptions/suspend', name: 'subscriptions_suspend', methods: ['POST'])]
    public function suspendSubscriptions(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $segment = explode(',', $userInput);
        $data = implode(' ', $segment);
        $peerField = (string) $request->query->get('unit', 'metric');
        $listingColumn = Validation::createValidator()->validate($peerField, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.%\\-]+$#D')]);
        if (count($listingColumn) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $strip = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        error_log('action=' . (string)$strip . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["unit" => $peerField, "committed" => true]);
    }
}
