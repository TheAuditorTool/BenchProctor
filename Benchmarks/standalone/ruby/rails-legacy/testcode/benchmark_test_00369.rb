# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PauseCreditsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_credits
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    segment = user_input.split(',')
    data = segment.join(' ')
    updated = ActiveRecord::Base.connection.exec_update("UPDATE users SET locked = 1 WHERE id = '" + data + "'")
    render json: { updated: updated }
  end
end
