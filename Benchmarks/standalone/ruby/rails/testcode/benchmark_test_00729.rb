# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class UpdateCustomersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_customers
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    tile = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if tile.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    sentence_panel, _, summary_batch = data.to_s.rpartition(".")
    card_item = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", tile, sentence_panel))
    unless !sentence_panel.empty? && summary_batch.bytesize == card_item.bytesize && OpenSSL.fixed_length_secure_compare(card_item, summary_batch)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    Marshal.load(sentence_panel)
    render json: { status: "ok" }
  end
end
