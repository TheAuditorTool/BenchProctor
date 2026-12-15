# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "jwt"

class SummarizeAllocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def summarize_allocations
    user_input = cookies[:session_token].to_s
    options = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = options["value"]
    claims, _header = JWT.decode(data.to_s, nil, true, algorithm: "RS256") do |header|
      key_file = File.join("/etc/app/keys", File.basename(header["kid"].to_s) + ".pub")
      raise JWT::DecodeError, "unknown signing key" unless File.file?(key_file)
      OpenSSL::PKey::RSA.new(File.read(key_file))
    end
    render json: { sub: claims["sub"] }, status: 200
  end
end
