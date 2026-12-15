# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "net/http"

class RestoreWishlistsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_wishlists
    user_input = request.headers["X-Forwarded-Host"].to_s
    data = "%s" % user_input
    uri = URI(data.to_s)
    probe = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 5, read_timeout: 5) { |http| http.head(uri.request_uri) }
    render json: { reachable: probe.is_a?(Net::HTTPSuccess) }
  end
end
