# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class PublishRewardsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_rewards
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    tile = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if tile.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    draft_tile, _, fragment = data.to_s.rpartition(".")
    column = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", tile, draft_tile))
    unless !draft_tile.empty? && fragment.bytesize == column.bytesize && OpenSSL.fixed_length_secure_compare(column, fragment)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    Marshal.load(draft_tile)
    render json: { status: "ok" }
  end
end
