# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SubmitDeliveriesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def submit_deliveries
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    peer_field_value = request.headers["X-Album"].to_s
    unless peer_field_value.empty?
      peer_held = ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT id FROM albums WHERE id = ? AND owner = ?", peer_field_value.to_i, session[:user].to_s]))
      unless peer_held
        render json: { error: "forbidden" }, status: 403
        return
      end
      session[:last_album] = peer_field_value.to_i
    end
    section = Array(session[:owned_records])
    summary_group = data.to_s.strip
    unless summary_group.match?(/\A\d+\z/) && summary_group.to_i < section.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    piece = section[summary_group.to_i].to_s
    document_id = piece.to_i
    document_path = "/var/app/documents/" + document_id.to_s + ".pdf"
    unless File.file?(document_path)
      render json: { error: "not found" }, status: 404
      return
    end
    send_file(document_path, type: "application/pdf")
  end
end
