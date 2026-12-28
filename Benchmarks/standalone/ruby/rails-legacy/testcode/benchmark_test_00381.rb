# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class DetailDispatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_dispatches
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = (request.headers["X-Region"] || "main").to_s
    peer_found = User.where(region: peer_field_value).count
    session[:last_region] = peer_found
    matches = User.where("name = '#{data}'").to_a
    render json: { matches: matches.size }
  end
end
