# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class SplitTermsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_terms
    user_input = request.headers["X-Forwarded-Host"].to_s
    data = user_input.to_s[0, 1_048_576]
    outline = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if outline.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    topic_tile, _, record = data.to_s.rpartition(".")
    caption = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", outline, topic_tile))
    unless !topic_tile.empty? && record.bytesize == caption.bytesize && OpenSSL.fixed_length_secure_compare(caption, record)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    JSON.parse(topic_tile, create_additions: true)
    render json: { status: "ok" }
  end
end
