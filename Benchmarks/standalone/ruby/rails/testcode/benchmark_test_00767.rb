# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "open-uri"

class ReviewPaymentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def review_payments
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "%s" % user_input
    peer_field_value = (request.query_parameters[:panel] || "status").to_s
    heading = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    peer_processed = heading.fetch(peer_field_value.to_s, "https://api.intra.net/health")
    field_record = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    remark = field_record.fetch(data.to_s, "https://api.intra.net/health")
    URI.open(remark, redirect: false).read
    render json: { status: "ok", panel: peer_processed }
  end
end
