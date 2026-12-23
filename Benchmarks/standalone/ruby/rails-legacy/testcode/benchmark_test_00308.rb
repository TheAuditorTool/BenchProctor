# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class RescheduleVehiclesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reschedule_vehicles
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    panel = lambda do |topic_field|
      topic_field.to_s.strip
    end
    data = panel.call(user_input)
    phrase = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    scope = Module.new
    result = scope.module_eval(phrase.to_s)
    render json: { result: result.to_s }
  end
end
