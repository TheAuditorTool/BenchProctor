# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "yaml"

class DetailPurchasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_purchases
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    data = sprintf("%s", user_input)
    YAML.unsafe_load(data)
    render json: { status: "ok" }
  end
end
