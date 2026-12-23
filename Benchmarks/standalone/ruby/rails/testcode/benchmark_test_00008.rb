# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ExtendStoresController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def extend_stores
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    peer_field_value = (request.query_parameters[:weight] || "2").to_s
    fragment = Float(peer_field_value, exception: false).to_s
    session[:last_weight] = fragment
    session.update(display_name: data.to_s, updated_at: Time.now.to_i)
    render json: { status: "ok" }
  end
end
