# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "net/http"

class ReopenVendorsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_vendors
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    sample = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = sample["value"]
    delivery = Net::HTTP.post(URI(data.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    render json: { delivered: delivery.code.to_i }
  end
end
