# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ListItinerariesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_itineraries
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    digest = OpenSSL::Digest.digest("BLAKE2b512", data.to_s).unpack1("H*")
    render json: { digest: digest }
  end
end
