# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PrioritizeVenuesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_venues
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    kind = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case kind
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    digest = OpenSSL::Digest.digest("SHA3-256", data.to_s).unpack1("H*")
    render json: { digest: digest }
  end
end
