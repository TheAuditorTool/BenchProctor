# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SplitStoresController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_stores
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    digest = OpenSSL::Digest.new("BLAKE2b512").hexdigest(data.to_s)
    render json: { digest: digest }
  end
end
