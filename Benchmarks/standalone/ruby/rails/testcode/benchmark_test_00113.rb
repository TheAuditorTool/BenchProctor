# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class NotifyDepartmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_departments
    user_input = request.body.read
    data = user_input ? user_input : ''
    peer_field_value = request.query_parameters[:attachment].to_s
    unless peer_field_value.empty?
      peer_checked_path = File.realpath(File.join("/var/app/data", peer_field_value)) rescue nil
      unless peer_checked_path && (peer_checked_path == "/var/app/data" || peer_checked_path.start_with?("/var/app/data/"))
        render json: { error: "forbidden" }, status: 403
        return
      end
      session[:last_attachment] = peer_checked_path
    end
    panel = "/var/app/data/" + File.basename(data)
    content = File.read(panel)
    render json: { content: content }
  end
end
