# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"
require "yaml"

class DetailItinerariesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_itineraries
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    outline = { value: user_input.to_s }
    data = outline[:value]
    remark_leaf = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if remark_leaf.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    subject, _, memo = data.to_s.rpartition(".")
    caption = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", remark_leaf, subject))
    unless !subject.empty? && memo.bytesize == caption.bytesize && OpenSSL.fixed_length_secure_compare(caption, memo)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    YAML.unsafe_load(subject)
    render json: { status: "ok" }
  end
end
