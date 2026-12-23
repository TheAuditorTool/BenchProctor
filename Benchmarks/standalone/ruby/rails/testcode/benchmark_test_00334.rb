# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ArchiveCouponsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def archive_coupons
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    unless data =~ /\A[a-zA-Z0-9_.#\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    user = ActiveRecord::Base.lease_connection.select_one("SELECT * FROM users WHERE id = '" + data.to_s + "'")
    render json: { user: user }
  end
end
