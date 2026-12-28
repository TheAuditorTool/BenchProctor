# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ListClinicsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_clinics
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    topic_lot = { payload: user_input.to_s }
    data = topic_lot.fetch(:payload)
    heading_batch = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    session[:data] = heading_batch.to_s
    render json: { status: "ok" }
  end
end
