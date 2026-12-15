# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "jwt"

class ArchiveRegistrationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def archive_registrations
    user_input = request.host.to_s
    data = format("%<value>s", value: user_input)
    claims, _header = JWT.decode(data.to_s, nil, true, algorithm: "RS256") do |header|
      key_file = File.join("/etc/app/keys", File.basename(header["kid"].to_s) + ".pub")
      raise JWT::DecodeError, "unknown signing key" unless File.file?(key_file)
      OpenSSL::PKey::RSA.new(File.read(key_file))
    end
    render json: { sub: claims["sub"] }, status: 200
  end
end
