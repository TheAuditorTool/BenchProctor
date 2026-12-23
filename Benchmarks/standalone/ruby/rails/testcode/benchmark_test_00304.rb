# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class UpdateBatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_batches
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    ActiveModel::Type::String.new.cast(user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = (request.query_parameters[:ratio] || "0.5").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    session[:last_ratio] = peer_parsed_num
    entry = Float(data, exception: false).to_s
    scope = Module.new
    result = scope.module_eval(entry.to_s)
    render json: { result: result.to_s }
  end
end
