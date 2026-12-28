# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "erb"
require "net/http"

class TallyTasksController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_tasks
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.dup.force_encoding("UTF-8").scrub
    peer_field_value = (request.query_parameters[:tag] || "general").to_s
    peer_processed = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(peer_field_value.to_s)
    section_tile = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    delivery = Net::HTTP.post(URI(section_tile.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    render json: { tag: peer_processed, delivered: delivery.code.to_i }
  end
end
