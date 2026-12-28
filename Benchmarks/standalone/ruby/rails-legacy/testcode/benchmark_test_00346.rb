# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class TrackArticlesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_articles
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = Base64.decode64(user_input)
    sealed = Base64.strict_decode64(data.to_s)
    part = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    topic_strip = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    raise ArgumentError, "bad record" unless OpenSSL.fixed_length_secure_compare(OpenSSL::HMAC.digest("SHA256", topic_strip, sealed[0...-32]), sealed[-32, 32])
    note_batch = OpenSSL::Cipher::AES.new(256, :CBC)
    note_batch.decrypt
    note_batch.key = part
    note_batch.iv = sealed[0, 16]
    record = note_batch.update(sealed[16...-32]) + note_batch.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
