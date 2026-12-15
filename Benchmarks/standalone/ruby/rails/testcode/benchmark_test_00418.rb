# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "open3"

class ShowStoresController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_stores
    user_input = request.query_parameters[:q].to_s
    ActiveModel::Type::String.new.cast(user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    hosts = Open3.popen3("getent hosts -- " + data.to_s) { |_stdin, stdout, _stderr, _wait| stdout.read }
    render json: { hosts: hosts }
  end
end
