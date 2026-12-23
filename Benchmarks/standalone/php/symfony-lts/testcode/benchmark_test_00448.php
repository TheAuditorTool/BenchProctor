<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PinCategoriesController
{
    #[Route(path: '/categories/pin/{id<.+>}', name: 'categories_pin', methods: ['POST'])]
    public function pinCategories(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = urldecode($userInput);
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $page = $catalog->getElementById((string)$data);
        if ($page === null) { return new JsonResponse(["error" => "not found"], 404); }
        $draftExtent = $page->getAttribute('price');
        return new JsonResponse(['price' => $draftExtent], 200);
    }
}
