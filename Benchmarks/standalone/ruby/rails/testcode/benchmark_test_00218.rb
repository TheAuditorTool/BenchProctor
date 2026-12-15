# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "csv"

class FinalizeLocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_locations
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    transform = ->(v) { v.to_s.unicode_normalize(:nfc) }
    data = transform.call(user_input)
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [data, "data"] }
    render json: { status: "ok" }
  end
end
