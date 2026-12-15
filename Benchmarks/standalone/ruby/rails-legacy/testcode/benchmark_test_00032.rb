# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "cgi"
require "base64"

class ExtendBookingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def extend_bookings
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = CGI.unescape(user_input)
    sealed = Base64.strict_decode64(data.to_s)
    legacy = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    legacy.decrypt
    legacy.key = Base64.strict_decode64(ENV.fetch("LEGACY_DES_KEY"))[0, legacy.key_len]
    legacy.iv = sealed[0, 8]
    record = legacy.update(sealed[8..]) + legacy.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
