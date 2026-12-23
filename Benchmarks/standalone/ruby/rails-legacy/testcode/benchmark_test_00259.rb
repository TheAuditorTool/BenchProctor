# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class CloseSegmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_segments
    user_input = (params[:variables] || {})[:input].to_s
    ActiveModel::Type::String.new.cast(user_input)
    record = user_input.split(',')
    data = record.join(' ')
    tile_row = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    part = tile_row.fetch(data.to_s, "/")
    head :see_other, location: part
  end
end
