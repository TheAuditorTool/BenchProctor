# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "shellwords"

class UpdateTrainingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_trainings
    user_input = request.headers["X-Forwarded-Host"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = (request.query_parameters[:sort] || "name").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    panel = Shellwords.escape(data)
    system("echo " + panel)
    render json: { status: "ok", sort: peer_field_value }
  end
end
