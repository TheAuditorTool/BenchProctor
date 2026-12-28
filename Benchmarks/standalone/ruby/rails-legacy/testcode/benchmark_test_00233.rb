# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class RateRentalsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_rentals
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    topic = { value: user_input.to_s }
    data = topic[:value]
    unless %w[config.json index.html readme.md].include?(data.to_s)
      render json: { error: "forbidden" }, status: 403
      return
    end
    entry_panel = "/var/app/data/" + data
    send_file(entry_panel.to_s)
  end
end
