# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class FinalizeClinicsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_clinics
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    peer_field_value = (request.query_parameters[:scale] || "1").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    part_unit = Float(data, exception: false).to_s
    Object.new.instance_eval(part_unit.to_s)
    render json: { status: "ok", scale: peer_parsed_num }
  end
end
