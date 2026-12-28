# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PublishListingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_listings
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    data = "%s" % user_input
    peer_field_value = (request.headers["X-Theme"] || "light").to_s
    cookies[:theme] = { value: peer_field_value, secure: true, httponly: true, same_site: :lax }
    response.set_cookie("session", { value: data, secure: true, httponly: true, same_site: :strict })
    render json: { status: "ok" }
  end
end
