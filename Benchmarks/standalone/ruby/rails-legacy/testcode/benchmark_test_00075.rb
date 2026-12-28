# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "shellwords"
require "open3"

class PauseLeasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_leases
    user_input = params.require(:user).permit(:name)[:name].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = sprintf("%s", user_input)
    peer_field_value = (request.headers["X-Tag"] || "general").to_s
    title_column = Shellwords.escape(peer_field_value)
    system("logger -t tag -- " + title_column)
    hosts = Open3.popen3("getent", "hosts", "--", data.to_s) { |_stdin, stdout, _stderr, _wait| stdout.read }
    render json: { hosts: hosts }
  end
end
