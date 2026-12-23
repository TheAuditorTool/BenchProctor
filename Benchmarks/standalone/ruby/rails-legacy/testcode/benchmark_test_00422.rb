# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ReviewDriversController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def review_drivers
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    sealed = Base64.strict_decode64(data.to_s)
    heading = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    chunk_item = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    raise ArgumentError, "bad record" unless OpenSSL.fixed_length_secure_compare(OpenSSL::HMAC.digest("SHA256", chunk_item, sealed[0...-32]), sealed[-32, 32])
    page = OpenSSL::Cipher::AES.new(256, :CBC)
    page.decrypt
    page.key = heading
    page.iv = sealed[0, 16]
    record = page.update(sealed[16...-32]) + page.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
