# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReopenSeasonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_seasons
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data, = user_input.to_s.partition("\0")
    peer_field_value = (request.query_parameters[:limit] || "20").to_s
    piece = Integer(peer_field_value, exception: false).to_s
    session[:last_limit] = piece
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    User.find_by_sql("SELECT * FROM users ORDER BY #{data}")
    render json: { status: "ok" }
  end
end
