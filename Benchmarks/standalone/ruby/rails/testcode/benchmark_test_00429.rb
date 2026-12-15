# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"

class PauseTripsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_trips
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    processed = data
    $stderr.puts("action=" + processed.to_s)
    render json: { logged: true }
  end
end
