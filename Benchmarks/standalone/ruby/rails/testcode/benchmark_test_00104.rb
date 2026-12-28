# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UpdateProductsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_products
    user_input = request.query_parameters[:q].to_s
    data = +""
    data << user_input.to_s
    listing = data.to_s.delete_prefix("/")
    content = File.read("/var/app/data/" + listing)
    render json: { content: content }
  end
end
